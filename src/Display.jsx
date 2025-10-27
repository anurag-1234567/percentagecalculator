import React from 'react'
import { useState } from "react";
function Display() {

    const [amount, setAmount] = useState("");
    const [discount, setDiscount] = useState("");
    const [result, setResult] = useState(null);

    const handleCalculate = () => {
        if (!amount || !discount) {
            alert("Please enter both Amount and Discount!");
            return;
        }

        const amt = parseFloat(amount);
        const disc = parseFloat(discount);
        const discountAmount = (amt * disc) / 100;
        const newPrice = amt - discountAmount;

        setResult({
            actual: amt.toFixed(2),
            discountAmt: discountAmount.toFixed(2),
            newPrice: newPrice.toFixed(2),
        });
    };

    const handleReset = () => {
        setAmount("");
        setDiscount("");
        setResult(null);
    };

  return (
    <div style={{marginTop:'200px'}}>
            <div  style={{ maxWidth: "450px", margin: "auto" ,boxShadow:'rgba(4, 138, 255, 1) 2px 4px 8px',padding:'30px'}}>
                <h3 style={{backgroundColor:'white'}} className="text-center mb-4">% CALCULATOR</h3>

                <div className="mb-3" style={{backgroundColor:'white'}}>
                    <label style={{backgroundColor:'white'}} className="form-label"> Enter Amount</label>
                    <input
                        type="text"
                        className="form-control"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Amount"
                    />
                </div>

                <div className="mb-3" style={{backgroundColor:'white'}}>
                    <label style={{backgroundColor:'white'}} className="form-label"> Discount Percentage</label>
                    <input
                        type="text"
                        className="form-control"
                        value={discount}
                        onChange={(e) => setDiscount(e.target.value)}
                        placeholder="Percentage"
                    />
                </div>

                <div style={{backgroundColor:'white'}} className="d-flex justify-content-between">
                    <button  className="btn btn-primary w-50 me-2" onClick={handleCalculate}>
                        Calculate
                    </button>
                    <button className="btn btn-primary w-50" onClick={handleReset}>
                        Reset
                    </button>
                </div>

                {result && (
                    <div className="mt-4 border rounded p-3 bg-light">
                        <h5 style={{backgroundColor:'white'}} className="text-center mb-3">Amount</h5>
                        <h6 style={{backgroundColor:'white'}}><strong style={{backgroundColor:'white'}}>Actual Amount:</strong> ₹{result.actual}</h6>
                        <h6 style={{backgroundColor:'white'}}><strong style={{backgroundColor:'white'}}>Discount:</strong> ₹{result.discountAmt}</h6>
                        <h6 style={{backgroundColor:'white'}}><strong style={{backgroundColor:'white'}}>New Price:</strong> ₹{result.newPrice}</h6>
                    </div>
                )}
            </div>
        </div>
  )
}

export default Display
