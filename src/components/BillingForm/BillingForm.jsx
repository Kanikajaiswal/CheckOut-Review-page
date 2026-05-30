import InputField from "./InputField";

export default function BillingForm() {
  return (
    <div className="billing-card">
      <p className="back-link">
        ← Back to plans
      </p>  

      <h2 className="heading">
        Review your details
      </h2>

      <p className="sub-heading">
        Billing Information
      </p>

      <div className="form-grid">

        <InputField label="Company Name" placeholder="abigyan" />
        <InputField label="Email" placeholder="abigyan.pandey@getreelax.com" />

        <InputField label="GST Number (Optional)" placeholder="GST Number" />
        <InputField label="PAN Number (Optional)" placeholder="PAN Number" />

        <InputField label="Premise/House no." placeholder="Premise/House no." />
        <InputField label="Street" placeholder="Street" />

        <InputField label="State" placeholder="Select state" />
        <InputField label="City" placeholder="Select city" />

        <InputField label="Country" placeholder="India" />
        <InputField label="Pin Code" placeholder="Pincode" />

      </div>

      <div className="button-group">

        <button className="cancel-btn">
          Cancel
        </button>

        <button className="save-btn">
          Save Details
        </button>
     

      </div>

    </div>
  );
}