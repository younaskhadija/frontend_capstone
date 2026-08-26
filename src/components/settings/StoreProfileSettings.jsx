import { useState } from "react";

const CATEGORIES = ["Electronics", "Apparel", "Industrial Equipment"];
const TAX_ID_PATTERN = /^[A-Z0-9]{8,12}$/;

const initialValues = {
  storeName: "",
  taxId: "",
  minimumOrderQuantity: "",
  primaryCategory: "",
};

function validate(values) {
  const errors = {};
  const storeName = values.storeName.trim();
  const taxId = values.taxId.trim();
  const quantity = Number(values.minimumOrderQuantity);

  if (storeName.length < 3 || storeName.length > 50) {
    errors.storeName = "Store name must be between 3 and 50 characters.";
  }

  if (!TAX_ID_PATTERN.test(taxId)) {
    errors.taxId = "Tax ID must contain 8 to 12 uppercase letters or numbers.";
  }

  if (
    values.minimumOrderQuantity === "" ||
    !Number.isInteger(quantity) ||
    quantity < 1
  ) {
    errors.minimumOrderQuantity =
      "Minimum order quantity must be a whole number of at least 1.";
  }

  if (!CATEGORIES.includes(values.primaryCategory)) {
    errors.primaryCategory = "Please select a primary category.";
  }

  return errors;
}

/**
 * Supplier store profile form.
 *
 * `onSubmit` receives the validated values, with minimumOrderQuantity as a number.
 */
export default function StoreProfileSettings({ onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };

    setValues(nextValues);
    if (errors[name]) {
      setErrors(validate(nextValues));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSubmit?.({
      ...values,
      storeName: values.storeName.trim(),
      taxId: values.taxId.trim(),
      minimumOrderQuantity: Number(values.minimumOrderQuantity),
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div>
        <label htmlFor="store-name">Store name</label>
        <input
          aria-describedby={errors.storeName ? "store-name-error" : undefined}
          aria-invalid={Boolean(errors.storeName)}
          id="store-name"
          maxLength={50}
          minLength={3}
          name="storeName"
          onChange={handleChange}
          required
          type="text"
          value={values.storeName}
        />
        {errors.storeName && (
          <p id="store-name-error" role="alert">
            {errors.storeName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="tax-id">Tax ID</label>
        <input
          aria-describedby={errors.taxId ? "tax-id-error" : undefined}
          aria-invalid={Boolean(errors.taxId)}
          id="tax-id"
          name="taxId"
          onChange={handleChange}
          pattern="[A-Z0-9]{8,12}"
          required
          type="text"
          value={values.taxId}
        />
        {errors.taxId && (
          <p id="tax-id-error" role="alert">
            {errors.taxId}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="minimum-order-quantity">Minimum order quantity</label>
        <input
          aria-describedby={
            errors.minimumOrderQuantity ? "minimum-order-quantity-error" : undefined
          }
          aria-invalid={Boolean(errors.minimumOrderQuantity)}
          id="minimum-order-quantity"
          min="1"
          name="minimumOrderQuantity"
          onChange={handleChange}
          required
          step="1"
          type="number"
          value={values.minimumOrderQuantity}
        />
        {errors.minimumOrderQuantity && (
          <p id="minimum-order-quantity-error" role="alert">
            {errors.minimumOrderQuantity}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="primary-category">Primary category</label>
        <select
          aria-describedby={
            errors.primaryCategory ? "primary-category-error" : undefined
          }
          aria-invalid={Boolean(errors.primaryCategory)}
          id="primary-category"
          name="primaryCategory"
          onChange={handleChange}
          required
          value={values.primaryCategory}
        >
          <option value="">Select a category</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {errors.primaryCategory && (
          <p id="primary-category-error" role="alert">
            {errors.primaryCategory}
          </p>
        )}
      </div>

      <button type="submit">Save store profile</button>
    </form>
  );
}
