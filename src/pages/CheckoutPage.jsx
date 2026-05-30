import Navbar from "../components/Navbar";
import BillingForm from "../components/BillingForm/BillingForm";
import OrderSummary from "../components/OrderSummary/OrderSummary";
import "../styles/checkout.css";

export default function CheckoutPage() {
  return (
    <>
      <Navbar />

      <div className="checkout-page">
        <BillingForm />
        <OrderSummary />
      </div>
    </>
  );
}