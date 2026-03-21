class Contenido {
    constructor(titulo, genero, anio) {
        this.titulo = titulo;
        this.genero = genero;
        this.anio = anio;
        this.disponible = true;
    }
    ficha() {
        return `${this.titulo} - ${this.genero} (${this.anio})`;
    }
    retirar() {
        this.disponible = false;
        return `${this.titulo} fue retirado`;
    }
    estado() {
        return this.disponible ? "Disponible" : "Retirado";
    }
}
class Pelicula extends Contenido {

    constructor(titulo, genero, anio, duracion) {
        super(titulo, genero, anio);
        this.duracion = duracion;
    }

    // Math.floor() → quita decimales
    // % → da el residuo (lo que sobra)
    duracionFormateada() {
        const horas = Math.floor(this.duracion / 60);
        const minutos = this.duracion % 60;

        return `${horas}h ${minutos}min`;
    }

    ficha() {
        return `${super.ficha()} - ${this.duracionFormateada()}`;
    }

}
class Serie extends Contenido {

    constructor(titulo, genero, anio, temporadas) {
    super(titulo, genero, anio);
    this.temporadas = temporadas;
    this.episodiosPorTemporada = 0;
}

registrarEpisodios(cantidad) {
    this.episodiosPorTemporada = cantidad;
}
totalEpisodios() {
    return this.temporadas * this.episodiosPorTemporada;
}

ficha() {
    return `${super.ficha()} - ${this.temporadas} temporadas - ${this.totalEpisodios()} episodios`;
}


}

const peli1 = new Pelicula("Hobres de Negr", "Sci-Fi", 1563, 136);
const peli2 = new Pelicula("Volver al futuro", "Accion", 2009, 162);

const serie1 = new Serie("juego de tronos", "Drama", 2020, 7);
serie1.registrarEpisodios(23);

const serie2 = new Serie("Dark", "Sci-Fi", 2017, 3);
serie2.registrarEpisodios(10);

console.log(peli1.ficha());
console.log(serie1.ficha());

serie1.retirar();
console.log(serie1.estado());