export default function OrderSummary() {
  return (
    <div className="summary-card">

      <h2 className="summary-heading">
        Order Summary
      </h2>

      {/* Plan Card */}
      <div className="plan-card">

        <div>
          <h3 className="price">
            ₹4,999
          </h3>

          <p className="month">
            /month
          </p>
          <p className="credits">
             Includes 5,000 credits/mo.
          </p>
        </div>

        <div className="selected-plan">
          <span>SELECTED PLAN</span>
          <h4>Startup</h4>
        </div>

      </div>

     <button className="upgrade-btn">
        ⓘ Upgrade to Growth Plan
     </button>

      {/* Wallet Section */}
      <div className="wallet-card">

        <div className="wallet-row">

          <div>
         <p>💳 Wallet Balance</p>
            <small>₹500.00 available</small>
         </div>

          <button className="small-btn">
            Apply
          </button>

        </div>

      </div>

      {/* Coupon Section */}
      <div className="coupon-card">

        <h4>Apply Coupon</h4>

        <div className="coupon-input">

          <input
            type="text"
            placeholder="Enter coupon code"
          />

          <button className="small-btn">
            Apply
          </button>

        </div>

        <div className="coupon-item">

    <div>
      <strong>WELCOME20</strong>
      
      <p>20% off on your first month</p>
      
    </div>

</div>

      <div className="coupon-item">

    <div>
      <strong>ANNUAL50</strong>
      <p>50% off on annual plans</p>
    </div>

</div>

      </div>

      {/* Price Summary */}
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

    </div>
  );
}