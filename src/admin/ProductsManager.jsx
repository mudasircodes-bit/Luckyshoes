import { useEffect, useState } from 'react'
import { supabase } from '../services/supabase'
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Tag,
  Camera,
  Upload,
  ImagePlus,
} from 'lucide-react'

const emptyForm = {
  name: '',
  brand: '',
  category: 'Women',
  style: '',
  description: '',
  price: '',
  is_on_sale: false,
  sale_price: '',
  sizes: '',
  colors: '',
  stock_quantity: '0',
  is_active: true,
}

const ProductsManager = () => {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)

  const [imageFile, setImageFile] = useState(null)
  const [currentImage, setCurrentImage] = useState('')
  const [imagePreview, setImagePreview] = useState('')

  const [galleryItems, setGalleryItems] = useState([])

  const [colorImages, setColorImages] = useState({})
  const [colorImageFiles, setColorImageFiles] = useState({})
  const [colorImagePreviews, setColorImagePreviews] = useState({})

  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')

  const colorsList = [
    ...new Set(
      form.colors
        .split(',')
        .map((color) => color.trim())
        .filter(Boolean)
    ),
  ]

  const fetchProducts = async () => {
    setFetching(true)

    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setProducts(data || [])
    }

    setFetching(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const updateField = (e) => {
    const { name, value, type, checked } = e.target

    setForm((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const uploadImage = async (file) => {
    const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const filePath = `${crypto.randomUUID()}.${extension}`

    const { error } = await supabase.storage
      .from('product-images')
      .upload(filePath, file, {
        upsert: false,
      })

    if (error) throw error

    const { data } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath)

    return data.publicUrl
  }

  const clearPreviews = () => {
    Object.values(colorImagePreviews).forEach((url) => {
      URL.revokeObjectURL(url)
    })

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }

    galleryItems.forEach((item) => {
      if (item.file && item.url) URL.revokeObjectURL(item.url)
    })
  }

  const resetForm = () => {
    clearPreviews()

    setForm(emptyForm)
    setEditingId(null)

    setImageFile(null)
    setCurrentImage('')
    setImagePreview('')
    setGalleryItems([])

    setColorImages({})
    setColorImageFiles({})
    setColorImagePreviews({})

    setError('')
  }

  const handleEdit = (product) => {
    clearPreviews()

    setEditingId(product.id)

    setForm({
      name: product.name || '',
      brand: product.brand || '',
      category: product.category || 'Women',
      style: product.style || '',
      description: product.description || '',
      price: String(product.price),
      is_on_sale: product.is_on_sale || false,
      sale_price: product.sale_price
        ? String(product.sale_price)
        : '',
      sizes: (product.sizes || []).join(', '),
      colors: (product.colors || []).join(', '),
      stock_quantity: String(product.stock_quantity),
      is_active: product.is_active,
    })

    setCurrentImage(product.image_url || '')
    setImageFile(null)
    setImagePreview('')

    setGalleryItems(
      Array.isArray(product.additional_images)
        ? product.additional_images.map((url) => ({
            id: crypto.randomUUID(),
            url,
            file: null,
          }))
        : []
    )

    setColorImages(
      product.color_images &&
      typeof product.color_images === 'object'
        ? product.color_images
        : {}
    )

    setColorImageFiles({})
    setColorImagePreviews({})
    setError('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleMainImageChange = (e) => {
    const file = e.target.files?.[0]

    if (!file) return

    if (imagePreview) URL.revokeObjectURL(imagePreview)

    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleAdditionalImagesChange = (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return

    const newItems = files.map((file) => ({
      id: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      file,
    }))

    setGalleryItems((previous) => [...previous, ...newItems])
    e.target.value = ''
  }

  const removeAdditionalImage = (id) => {
    setGalleryItems((previous) => {
      const itemToRemove = previous.find((item) => item.id === id)

      if (itemToRemove?.file && itemToRemove.url) {
        URL.revokeObjectURL(itemToRemove.url)
      }

      return previous.filter((item) => item.id !== id)
    })
  }

  const handleColorImageChange = (color, file) => {
    if (!file) return

    setColorImagePreviews((previous) => {
      if (previous[color]) {
        URL.revokeObjectURL(previous[color])
      }

      return {
        ...previous,
        [color]: URL.createObjectURL(file),
      }
    })

    setColorImageFiles((previous) => ({
      ...previous,
      [color]: file,
    }))
  }

  const removeColorImage = (color) => {
    if (colorImagePreviews[color]) {
      URL.revokeObjectURL(colorImagePreviews[color])
    }

    setColorImages((previous) => {
      const updated = { ...previous }
      delete updated[color]
      return updated
    })

    setColorImageFiles((previous) => {
      const updated = { ...previous }
      delete updated[color]
      return updated
    })

    setColorImagePreviews((previous) => {
      const updated = { ...previous }
      delete updated[color]
      return updated
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.style) {
      setError('Please select a shoe style.')
      return
    }

    const originalPrice = Number(form.price)
    const discountedPrice = Number(form.sale_price)

    if (!Number.isFinite(originalPrice) || originalPrice <= 0) {
      setError('Please enter a valid original price.')
      return
    }

    if (
      form.is_on_sale &&
      (
        !form.sale_price ||
        !Number.isFinite(discountedPrice) ||
        discountedPrice <= 0 ||
        discountedPrice >= originalPrice
      )
    ) {
      setError(
        'Sale price must be greater than zero and lower than the original price.'
      )
      return
    }

    if (
      !Number.isInteger(Number(form.stock_quantity)) ||
      Number(form.stock_quantity) < 0
    ) {
      setError('Please enter a valid stock quantity.')
      return
    }

    setLoading(true)

    try {
      let imageUrl = currentImage

      if (imageFile) {
        imageUrl = await uploadImage(imageFile)
      }

      const updatedColorImages = { ...colorImages }

      for (const color of colorsList) {
        const file = colorImageFiles[color]

        if (file) {
          updatedColorImages[color] = await uploadImage(file)
        }
      }

      Object.keys(updatedColorImages).forEach((color) => {
        if (!colorsList.includes(color)) {
          delete updatedColorImages[color]
        }
      })

      const additionalImageUrls = []

      for (const item of galleryItems) {
        if (item.file) {
          additionalImageUrls.push(await uploadImage(item.file))
        } else if (item.url) {
          additionalImageUrls.push(item.url)
        }
      }

      const productData = {
        name: form.name.trim(),
        brand: form.brand.trim(),
        category: form.category,
        style: form.style,
        description: form.description.trim(),
        price: originalPrice,
        is_on_sale: form.is_on_sale,
        sale_price: form.is_on_sale ? discountedPrice : null,
        image_url: imageUrl || null,
        additional_images: additionalImageUrls,
        color_images: updatedColorImages,
        sizes: form.sizes
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        colors: colorsList,
        stock_quantity: Number(form.stock_quantity),
        is_active: form.is_active,
      }

      const result = editingId
        ? await supabase
            .from('products')
            .update(productData)
            .eq('id', editingId)
        : await supabase
            .from('products')
            .insert(productData)

      if (result.error) throw result.error

      alert(
        editingId
          ? 'Product updated successfully!'
          : 'Product added successfully!'
      )

      resetForm()
      await fetchProducts()
    } catch (err) {
      console.error(err)
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    )

    if (!confirmed) return

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', product.id)

    if (error) {
      setError(error.message)
      return
    }

    if (editingId === product.id) resetForm()

    await fetchProducts()
  }

  const formatPrice = (price) =>
    Number(price).toLocaleString('en-PK')

  const originalPrice = Number(form.price)
  const discountedPrice = Number(form.sale_price)

  const discountPercentage =
    form.is_on_sale &&
    originalPrice > 0 &&
    discountedPrice > 0 &&
    discountedPrice < originalPrice
      ? Math.round(
          ((originalPrice - discountedPrice) / originalPrice) * 100
        )
      : 0

  return (
    <section className="space-y-10">

      {/* ADD / EDIT PRODUCT FORM */}

      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">

        <div className="flex justify-between items-center mb-7">
          <div>
            <h2 className="text-2xl font-bold">
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Enter product details and inventory information.
            </p>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-gray-500"
            >
              <X />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="block font-semibold mb-2">Product Name</label>
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              required
              className="w-full border rounded-lg p-3"
              placeholder="Enter shoe name"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Brand</label>
            <input
              name="brand"
              value={form.brand}
              onChange={updateField}
              className="w-full border rounded-lg p-3"
              placeholder="Enter brand"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={updateField}
              className="w-full border rounded-lg p-3"
            >
              <option value="Women">Women</option>
              <option value="Children">Children</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Shoe Style</label>
            <select
              name="style"
              value={form.style}
              onChange={updateField}
              required
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select Shoe Style</option>

              <option value="Joggers">Joggers</option>
              <option value="Casual">Casual</option>

              <option value="Ladies Fancy Heel Shoes">Ladies Fancy Heel Shoes</option>
              <option value="Ladies Cout Shoes">Ladies Cout Shoes</option>
              <option value="Ladies Bridal shoes">Ladies Bridal shoes</option>
              <option value="Ladies Casual shoes">Ladies Casual shoes</option>
              <option value="Ladies Pumpy">Ladies Pumpy</option>

              <option value="Kids jogger">Kids jogger</option>
              <option value="Kids Pumpy">Kids Pumpy</option>
              <option value="Kids slippers">Kids slippers</option>
              <option value="Kids Dress shoes">Kids Dress shoes</option>
              <option value="Kids Loffar shoes">Kids Loffar shoes</option>
              <option value="Kidi Long shoes">Kidi Long shoes</option>
              <option value="Kids Baby Sandal">Kids Baby Sandal</option>
              <option value="Kids Baba Sandal">Kids Baba Sandal</option>

              <option value="Zero Baby shoes">Zero Baby shoes</option>
              <option value="Zero Baba Shoes">Zero Baba Shoes</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Original Price (Rs.)
            </label>
            <input
              type="number"
              name="price"
              min="0.01"
              step="0.01"
              value={form.price}
              onChange={updateField}
              required
              className="w-full border rounded-lg p-3"
              placeholder="5000"
            />
          </div>

          {/* SALE SETTINGS */}

          <div className="md:col-span-2 border border-orange-200 bg-orange-50 rounded-xl p-5 space-y-5">

            <div className="flex items-center gap-3">
              <Tag className="text-orange-600" size={23} />
              <div>
                <h3 className="font-bold text-lg">Product Sale</h3>
                <p className="text-sm text-gray-600">
                  Enable a discount for this product.
                </p>
              </div>
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="is_on_sale"
                checked={form.is_on_sale}
                onChange={updateField}
                className="w-5 h-5 accent-orange-600"
              />
              <span className="font-semibold">
                Enable Sale for this product
              </span>
            </label>

            {form.is_on_sale && (
              <div className="space-y-4">
                <div>
                  <label className="block font-semibold mb-2">
                    Discounted Price (Rs.)
                  </label>
                  <input
                    type="number"
                    name="sale_price"
                    min="0.01"
                    step="0.01"
                    value={form.sale_price}
                    onChange={updateField}
                    required
                    className="w-full border rounded-lg p-3 bg-white"
                    placeholder="3999"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Enter a price lower than the original price.
                  </p>
                </div>

                {discountPercentage > 0 && (
                  <div className="bg-white border rounded-xl p-4">
                    <p className="font-semibold mb-3">Price Preview</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-gray-500 line-through">
                        Rs. {formatPrice(originalPrice)}
                      </span>
                      <span className="text-2xl font-bold text-red-600">
                        Rs. {formatPrice(discountedPrice)}
                      </span>
                      <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">
                        {discountPercentage}% OFF
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {!form.is_on_sale && (
              <p className="text-sm text-gray-600">
                Sale is disabled. Customers will see the normal product price.
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block font-semibold mb-2">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              rows="3"
              className="w-full border rounded-lg p-3"
              placeholder="Describe the footwear"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Sizes (separate with commas)
            </label>
            <input
              name="sizes"
              value={form.sizes}
              onChange={updateField}
              className="w-full border rounded-lg p-3"
              placeholder="36, 37, 38, 39, 40"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Colors (separate with commas)
            </label>
            <input
              name="colors"
              value={form.colors}
              onChange={updateField}
              className="w-full border rounded-lg p-3"
              placeholder="Black, White, Pink"
            />
          </div>

          {/* COLOR IMAGE EDITOR */}

          {colorsList.length > 0 && (
            <div className="md:col-span-2 border rounded-2xl p-5 md:p-7 space-y-7">

              <div>
                <h3 className="text-xl font-bold">Color Photos</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Add a separate large photo for every available color.
                </p>
              </div>

              {colorsList.map((color) => {
                const preview =
                  colorImagePreviews[color] || colorImages[color]

                return (
                  <div
                    key={color}
                    className="border rounded-xl p-4 md:p-5 space-y-4"
                  >
                    <h4 className="font-bold text-lg">{color}</h4>

                    <div className="w-full bg-gray-100 rounded-xl overflow-hidden">
                      {preview ? (
                        <img
                          src={preview}
                          alt={`${color} shoe`}
                          className="w-full h-72 md:h-96 object-contain"
                        />
                      ) : (
                        <div className="w-full h-72 md:h-96 flex flex-col items-center justify-center text-gray-400 gap-3">
                          <ImagePlus size={55} />
                          <p>No photo added for {color}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-3">

                      <label className="flex items-center gap-2 cursor-pointer bg-black text-white px-5 py-3 rounded-lg hover:bg-orange-600">
                        <Camera size={19} />
                        Take Photo
                        <input
                          type="file"
                          accept="image/*"
                          capture="environment"
                          className="hidden"
                          onChange={(e) => {
                            handleColorImageChange(color, e.target.files?.[0])
                            e.target.value = ''
                          }}
                        />
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer border px-5 py-3 rounded-lg hover:border-orange-600">
                        <Upload size={19} />
                        Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            handleColorImageChange(color, e.target.files?.[0])
                            e.target.value = ''
                          }}
                        />
                      </label>

                      {preview && (
                        <button
                          type="button"
                          onClick={() => removeColorImage(color)}
                          className="flex items-center gap-2 text-red-600 border border-red-200 px-4 py-3 rounded-lg"
                        >
                          <Trash2 size={18} />
                          Remove Photo
                        </button>
                      )}

                    </div>
                  </div>
                )
              })}
            </div>
          )}

          <div>
            <label className="block font-semibold mb-2">
              Stock Quantity
            </label>
            <input
              type="number"
              name="stock_quantity"
              min="0"
              step="1"
              value={form.stock_quantity}
              onChange={updateField}
              required
              className="w-full border rounded-lg p-3"
            />
          </div>

          {/* MAIN PRODUCT IMAGE */}

          <div className="md:col-span-2">
            <label className="block font-semibold mb-2">
              Main Product Image
            </label>

            {(imagePreview || currentImage) && (
              <img
                src={imagePreview || currentImage}
                alt="Main product"
                className="w-full max-w-2xl h-72 md:h-96 object-contain bg-gray-100 rounded-xl mb-4"
              />
            )}

            <div className="flex flex-wrap gap-3">

              <label className="flex items-center gap-2 cursor-pointer bg-black text-white px-5 py-3 rounded-lg hover:bg-orange-600">
                <Camera size={19} />
                Take Photo
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={handleMainImageChange}
                />
              </label>

              <label className="flex items-center gap-2 cursor-pointer border px-5 py-3 rounded-lg hover:border-orange-600">
                <Upload size={19} />
                Upload Image
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleMainImageChange}
                />
              </label>

            </div>
          </div>

          {/* ADDITIONAL PRODUCT GALLERY IMAGES */}

          <div className="md:col-span-2 border border-gray-200 rounded-2xl p-5 md:p-7 space-y-5">
            <div>
              <h3 className="text-xl font-bold">Additional Product Images</h3>
              <p className="text-sm text-gray-500 mt-1">
                Upload multiple extra photos of this same shoe. These photos are
                separate from the main image and do not depend on the available colors.
              </p>
            </div>

            <label className="inline-flex items-center gap-2 cursor-pointer bg-black text-white px-5 py-3 rounded-lg hover:bg-orange-600">
              <ImagePlus size={19} />
              Select Multiple Photos
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleAdditionalImagesChange}
              />
            </label>

            {galleryItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {galleryItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="border rounded-xl p-3 space-y-3"
                  >
                    <div className="w-full h-64 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={item.url}
                        alt={`Additional product photo ${index + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium">
                        Photo {index + 1}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeAdditionalImage(item.id)}
                        className="text-sm text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No additional photos selected yet.
              </p>
            )}
          </div>

          <label className="flex items-center gap-3 md:col-span-2">
            <input
              type="checkbox"
              name="is_active"
              checked={form.is_active}
              onChange={updateField}
            />
            <span className="font-semibold">
              Show this product in the shop
            </span>
          </label>

          {error && (
            <p className="md:col-span-2 text-red-600 text-sm">
              {error}
            </p>
          )}

          <div className="md:col-span-2 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-black text-white px-7 py-3 rounded-lg hover:bg-orange-600 disabled:opacity-50"
            >
              <Plus size={18} />
              {loading
                ? 'Saving...'
                : editingId
                  ? 'Update Product'
                  : 'Add Product'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="border px-6 py-3 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>

        </form>
      </div>

      {/* MANAGE PRODUCTS */}

      <div className="bg-white rounded-2xl border border-gray-200 p-6">

        <h2 className="text-2xl font-bold mb-6">
          Manage Products ({products.length})
        </h2>

        {fetching ? (
          <p className="text-gray-500">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="text-gray-500">No products found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[850px]">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-3">Product</th>
                  <th>Category</th>
                  <th>Style</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        {product.image_url && (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-14 h-14 object-cover rounded-lg"
                          />
                        )}

                        <div>
                          <span className="font-semibold block">
                            {product.name}
                          </span>

                          {product.is_on_sale && (
                            <span className="inline-block bg-red-600 text-white text-xs font-bold px-2 py-1 rounded mt-1">
                              SALE
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    <td>{product.category}</td>
                    <td>{product.style || 'Not assigned'}</td>

                    <td>
                      {product.is_on_sale ? (
                        <div>
                          <p className="text-gray-400 line-through text-sm">
                            Rs. {formatPrice(product.price)}
                          </p>
                          <p className="font-bold text-red-600">
                            Rs. {formatPrice(product.sale_price)}
                          </p>
                        </div>
                      ) : (
                        <span>Rs. {formatPrice(product.price)}</span>
                      )}
                    </td>

                    <td>{product.stock_quantity}</td>

                    <td>
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(product)}
                          className="text-blue-600"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Pencil size={19} />
                        </button>

                        <button
                          onClick={() => handleDelete(product)}
                          className="text-red-600"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 size={19} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </section>
  )
}

export default ProductsManager