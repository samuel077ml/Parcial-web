const obtenerValorInput = () =>{
    let inputTexto = document.getElementById('input_capital');
    let valor = inputTexto.value
    peticionApi(valor)
    console.log(valor)
    alert(valor)
}

const peticionApi = (capital) =>{
    const baseURL= 'https://restcountries.com/v3.1/'
    const enpoint = `capital/${capital}`; 
    const url= `${baseURL}${enpoint}`;
    
    axios.get(url)
    .then(res => printData(res.data))
    .catch(err=>console.log(err));
}

const printData =(data)=> {
    let respuesta = document.getElementById('show-information')
    respuesta.innerHTML = `
    <label><h3>Pais: ${data[0].name.common}</h3></label>
    <label><h3>Nombre Completo: ${data[0].name.nativeName.spa.official}</h3></label>
    <label><h3>Región: ${data[0].region}</h3></label>
    <label><h3>Subregión: ${data[0].subregion}</h3></label>
    <label><h3>Lenguaje: ${data[0].languages.spa}</h3></label>
    
    `;
    
}