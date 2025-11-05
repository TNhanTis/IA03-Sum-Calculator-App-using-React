import React, { useState } from "react";
import "../App.css";

function SumCalculator() {
    // State lưu trữ giá trị nhập và kết quả
    const [number1, setNumber1] = useState("");
    const [number2, setNumber2] = useState("");
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    // Regex kiểm tra chuỗi chỉ toàn số (hỗ trợ số âm, số thập phân)
    const numberRegex = /^[+-]?(\d+\.?\d*|\d*\.\d+)$/;

    const isValidNumber = (str) => {
        return numberRegex.test(str);
    };

    const handleCalculate = () => {
        // Kiểm tra validation
        if (number1 === "" || number2 === "") {
            setError("⚠ Please enter both numbers.");
            setResult(null);
            return;
        }

        // Kiểm tra định dạng số bằng regex
        if (!isValidNumber(number1) || !isValidNumber(number2)) {
            setError("⚠ Invalid input! Please enter valid numbers (e.g., 123, 0.5, -12.3, +42).");
            setResult(null);
            return;
        }

        // Chuyển sang số
        const num1 = parseFloat(number1);
        const num2 = parseFloat(number2);

        // Tính tổng
        setError("");
        setResult(num1 + num2);
    };

    return (
        <div className="calculator-container">
            <h2>🧮 Sum Calculator</h2>

            <div className="input-group">
                <label>Number 1:</label>
                <input
                    type="text"
                    value={number1}
                    onChange={(e) => setNumber1(e.target.value)}
                    placeholder="Enter first number"
                />
            </div>

            <div className="input-group">
                <label>Number 2:</label>
                <input
                    type="text"
                    value={number2}
                    onChange={(e) => setNumber2(e.target.value)}
                    placeholder="Enter second number"
                />
            </div>

            <button onClick={handleCalculate}>Calculate Sum</button>

            {error && <p className="error-message">{error}</p>}
            {result !== null && !error && (
                <p className="result">Result: {result}</p>
            )}
        </div>
    );
}

export default SumCalculator;
