const CouponSection = () => {
  return (
    <div>

      <input
        placeholder="Enter coupon code"
      />

      <button>
        Apply
      </button>

      <div>
        WELCOME20
      </div>

      <div>
        ANNUAL50
      </div>

    </div>
    <div className="price-summary">

  <div className="price-row">
    <span>Subtotal</span>
    <span>₹14,999</span>
  </div>

  <div className="price-row">
    <span>Tax (18% GST)</span>
    <span>₹1,079</span>
  </div>

  <div className="total-row">
    <span>Total Due Today</span>
    <span>₹16,078.64</span>
  </div>

</div>

<button className="payment-btn">
  Proceed to Payment
</button>
  );
};


export default CouponSection;