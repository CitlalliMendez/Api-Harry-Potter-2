const { createApp } = Vue

createApp({

data(){
return{

personajes:[],
busqueda:"",
filtro:"",
seleccionado:{}

}
},

methods:{

verMas(p){
this.seleccionado = p
}

},

computed:{

personajesFiltrados(){

let resultado = this.personajes

if(this.busqueda){
resultado = resultado.filter(p =>
p.name.toLowerCase().includes(this.busqueda.toLowerCase()))
}

if(this.filtro == "students"){
resultado = resultado.filter(p => p.hogwartsStudent)
}

if(this.filtro == "staff"){
resultado = resultado.filter(p => p.hogwartsStaff)
}

if(this.filtro == "gryffindor"){
resultado = resultado.filter(p => p.house == "Gryffindor")
}

if(this.filtro == "slytherin"){
resultado = resultado.filter(p => p.house == "Slytherin")
}

if(this.filtro == "ravenclaw"){
resultado = resultado.filter(p => p.house == "Ravenclaw")
}

if(this.filtro == "hufflepuff"){
resultado = resultado.filter(p => p.house == "Hufflepuff")
}

return resultado

},

porcentaje(){
return (this.personajesFiltrados.length * 100) / this.personajes.length
}

},

mounted(){

axios.get("https://hp-api.onrender.com/api/characters")
.then(res =>{
this.personajes = res.data
})

}

}).mount("#app")