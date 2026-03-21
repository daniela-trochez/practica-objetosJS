class Empleado {

    constructor(nombre, cargo, salario) {
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.activo = true;
    }
    presentarse() {
        return `hola, soy ${this.nombre} y mi cargo es ${this.cargo}`;
    }
    calcularSalarioAnual() {
        return this.salario * 12;
    }
    desactivar() {
        this.activo = false;
        return `${this.nombre} ha sido desactivado`;
    }

    info() {
        return `Nombre: ${this.nombre}, Cargo: ${this.cargo}, Salario: ${this.salario}, Activo: ${this.activo}`;
    }

}
let emp1 = new Empleado("hernando", "frontend", 3000);
let emp2 = new Empleado("pepito", "backend", 4000);
let emp3 = new Empleado("pepita", "analista", 2500);

console.log(emp1.presentarse());
console.log(emp2.calcularSalarioAnual());
console.log(emp3.info());

emp2.desactivar();
console.log(emp2.info());

class Lider extends Empleado {


    constructor(nombre, salario, equipo) {
        super(nombre, "Lider de equipo", salario);
        this.equipo = equipo;
    }
    presentarEquipo() {
        return `Mi equipo es: ${this.equipo.join(", ")}`;
    }
    agregarMiembro(nombre) {
        this.equipo.push(nombre);
        return `${nombre} fue agregado al equipo`;
    }
    info() {
    return `${super.info()}, Equipo: ${this.equipo.length} personas`;
}

}
const lider1 = new Lider("Carlos", 5000, ["juana", "Luis"]);
console.log(lider1.presentarEquipo())
console.log(lider1.agregarMiembro("tomas"))
console.log(lider1.presentarEquipo())
console.log(lider1.info())

console.log("======1.3 Escenario completo========");



let emp4 =  new Empleado ("Herry","Secretario",500);
let emp5 =  new Empleado ("Lucio","Junio Java",600);
let emp6 =  new Empleado ("Luna","junior Data",780);

let lider2 =  new Lider ("Alina",4500,["manuel","rosa"]);
let lider3 =  new Lider ("Luna",5000,["pepe","juanes","shaki"]);

let empleados =[emp4, emp5, emp6,lider2, lider3];


let total_mensual = 0;
for (let index = 0; index < empleados.length; index++) {
       total_mensual += empleados[index].salario;
      
      
}

let total_anual = total_mensual  *12;
console.log(`El total anual es $ ${total_anual}, y el total mensual es de $ ${total_mensual}`)

console.log("Desactivar Empleado")
emp4.desactivar();
console.log(emp4.info());

console.log("INFORMACIÓN DE LADERES")
console.log(lider1.info());
console.log(lider1.presentarEquipo());

console.log(lider2.info());
console.log(lider2.presentarEquipo());

