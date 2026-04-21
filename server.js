const soap = require('soap');
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8000;

/* ================= CALCULATOR ================= */
const calculatorService = {
    CalculatorService: {
        CalculatorPort: {

            Add(args) {
                return { result: parseFloat(args.a) + parseFloat(args.b) };
            },

            Subtract(args) {
                return { result: parseFloat(args.a) - parseFloat(args.b) };
            },

            Multiply(args) {
                return { result: parseFloat(args.a) * parseFloat(args.b) };
            },

            Divide(args) {
                if (parseFloat(args.b) === 0) {
                    throw {
                        Fault: {
                            Code: { Value: 'DIVIDE_BY_ZERO' },
                            Reason: { Text: 'Division par zéro impossible' }
                        }
                    };
                }
                return { result: parseFloat(args.a) / parseFloat(args.b) };
            },

            Modulo(args) {
                return { result: parseFloat(args.a) % parseFloat(args.b) };
            },

            Power(args) {
                return { result: Math.pow(args.a, args.b) };
            }
        }
    }
};

/* ================= TEMPERATURE ================= */
const temperatureService = {
    TemperatureService: {
        TemperaturePort: {

            CelsiusToFahrenheit(args) {
                return { result: args.celsius * 9 / 5 + 32 };
            },

            FahrenheitToCelsius(args) {
                return { result: (args.fahrenheit - 32) * 5 / 9 };
            },

            CelsiusToKelvin(args) {
                return { result: parseFloat(args.celsius) + 273.15 };
            }
        }
    }
};

/* ================= WSDL ================= */
const wsdl = fs.readFileSync(
    path.join(__dirname, 'calculator.wsdl'),
    'utf8'
);

/* ================= SERVER START ================= */
app.listen(PORT, () => {
    console.log(`🚀 Server running http://localhost:${PORT}`);

    soap.listen(app, '/calculator', calculatorService, wsdl);
    soap.listen(app, '/temperature', temperatureService, wsdl);

    console.log(`✔ Calculator: http://localhost:${PORT}/calculator?wsdl`);
    console.log(`✔ Temperature: http://localhost:${PORT}/temperature?wsdl`);
});