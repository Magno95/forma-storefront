import { countries } from "@/lib/commerce";
import type { CartLabels } from "./labels";

const textFields = {
  name: { autoComplete: "name", minLength: 2, maxLength: 100, type: "text" },
  email: { autoComplete: "email", maxLength: 225, type: "email" },
  address: { autoComplete: "shipping street-address", minLength: 4, maxLength: 120, type: "text" },
  city: { autoComplete: "shipping address-level2", minLength: 2, maxLength: 80, type: "text" },
  postalCode: { autoComplete: "shipping postal-code", minLength: 3, maxLength: 10, type: "text" },
} as const;

export function DeliveryFields({ labels, pending, invalid }: {
  labels: CartLabels; pending: boolean; invalid: string[];
}) {
  function textField(name: keyof typeof textFields, wide = false) {
    const invalidField = invalid.includes(name);
    return (
      <div className={wide ? "checkout-field wide-field" : "checkout-field"}>
        <label htmlFor={name}>{labels[name]}</label>
        <input id={name} name={name} {...textFields[name]} placeholder=" " required
          aria-invalid={invalidField || undefined} aria-describedby={invalidField ? `${name}-error` : undefined} />
        {invalidField && <p className="field-error" id={`${name}-error`}>{labels.invalidField}</p>}
      </div>
    );
  }

  return (
    <>
      <fieldset className="checkout-section" disabled={pending}>
        <legend>{labels.contacts}</legend>
        {textField("email")}
        <p className="checkout-note">{labels.checkoutDescription}</p>
      </fieldset>

      <fieldset className="checkout-section" disabled={pending}>
        <legend>{labels.shippingAddress}</legend>
        <div className="address-grid">
          {textField("name")}
          <div className="checkout-field">
            <label htmlFor="country">{labels.country}</label>
            <span className="select-control">
              <select id="country" name="country" autoComplete="shipping country" defaultValue="" required
                aria-invalid={invalid.includes("country") || undefined}
                aria-describedby={invalid.includes("country") ? "country-error" : undefined}>
                <option value="" disabled>{labels.countryPrompt}</option>
                {countries.map((country) => <option key={country} value={country}>{labels[country]}</option>)}
              </select>
            </span>
            {invalid.includes("country") && <p className="field-error" id="country-error">{labels.invalidField}</p>}
          </div>
          {textField("address", true)}
          {textField("city")}
          {textField("postalCode")}
        </div>
      </fieldset>
    </>
  );
}
