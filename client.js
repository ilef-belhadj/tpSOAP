const soap = require('soap');

const calcUrl = 'http://localhost:8000/calculator?wsdl';
const tempUrl = 'http://localhost:8000/temperature?wsdl';

async function main() {
    try {

        const client = await soap.createClientAsync(calcUrl);
        console.log('✅ Calculator connected');

        console.log((await client.AddAsync({ a: 10, b: 5 }))[0].result);
        console.log((await client.SubtractAsync({ a: 10, b: 3 }))[0].result);
        console.log((await client.MultiplyAsync({ a: 4, b: 7 }))[0].result);
        console.log((await client.DivideAsync({ a: 20, b: 4 }))[0].result);
        console.log((await client.ModuloAsync({ a: 10, b: 3 }))[0].result);
        console.log((await client.PowerAsync({ a: 2, b: 3 }))[0].result);

        const tempClient = await soap.createClientAsync(tempUrl);
        console.log('\n--- Temperature ---');

        console.log((await tempClient.CelsiusToFahrenheitAsync({ celsius: 25 }))[0].result);
        console.log((await tempClient.FahrenheitToCelsiusAsync({ fahrenheit: 100 }))[0].result);
        console.log((await tempClient.CelsiusToKelvinAsync({ celsius: 0 }))[0].result);

    } catch (err) {
        console.log('Error:', err.message);
    }
}

main();