import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-tarjeta-credito',
  standalone: true,
  imports: [],
  templateUrl: './tarjeta-credito.html',
  styleUrl: './tarjeta-credito.css',
})
export class TarjetaCredito { // implements OnInit
  listTarjetas: any[] = []; /*{ titular: 'Juan Perez', numeroTarjeta: '25252526262', fechaExpiracion: '11/23', cvv: '123' }, // se le agrego esta parte
    { titular: 'Miguel Gonzalez', numeroTarjeta: '252526262', fechaExpiracion: '11/24', cvv: '312' },*/
     accion = 'Agregar';
  form: FormGroup;
  id : number | undefined;

  // aqui si lo toco se friega FormBuilder, private toastr: ToastrService, private _tarjetaService: TarjetaService <- este da problemas
  constructor(private fb: FormBuilder){
    this.form = this.fb.group({
      titular : ['', Validators.required],
      numeroTarjeta: ['', [Validators.required, Validators.maxLength(16), Validators.minLength(16)]], // hacemos el llamdo por parametros
      fechaExpiracion: ['', [Validators.required, Validators.maxLength(5), Validators.minLength(5)]],
      cvv: ['', [Validators.required, Validators.maxLength(3), Validators.minLength(3)]]
    })

    //ngOnInit(): void; deberia de ir pero tendria que modificar, por ende no va 
  }

  /* esto deberia pero se jode
    obtenerTarjetas() {
      this.obtenerService.getListTarjetas().subscribe(data => {
      console.log(data);
      this.ListTarjetas = data;
      }, error => {
         console.log(error):
      })
    }
  */
  
  /*guardarTarjeta(){ cambiamos el nombre de agregarTarjeta
    //console.log(this.form); se elimina

    const tarjeta: any = {
      titular: this.form.get('titular')?.value,
      numeroTarjeta: this.form.get('numeroTarjeta')?.value,
      fechaExpiracion: this.form.get('fechaExpiracion')?.value,
      cvv: this.form.get('cvv')?.value,
    }
    if(this.id == undefined){
      
        //Agregamos una tarjeta
        //this.toastr.success('La Tarjeta fue Registrada con exito', 'Tarjeta Registrada'); metodo este esta dando problemas por no tener el app.module y no tener el toast dentro de ella
        this.obtenerTarjetas();
        this.form.reset();

    }, error => {
      this.toastr.error('opss.. ocurrio un error', 'error');
      console.log(error);
      })
    }else{
      
      tarjeta.id = this.id;
      
      //Editamos una tarjeta
      this._tarjetaService.updateTarjeta(this.id,tarjeta).subcrisbe(data => {
      this.form.reset();
      this.accion = "Agregar";
      this.id = undefined;
      this.toastr.info("La tarjeta fue actualizada", "Tarjerta Actualizada");
      this.obtenerTarjetas();
      }, error =>{
      console.log(error);
      });
    }

  }*/

  
  // se creo este metodo, pero me friega todo el programa
  /*eliminarTarjeta(id: number){
    this._tarjetaService.deleteTarjeta(id).subscribe(data =>{ //si esta dando problema no sirve
      this.toastr.error("La trajeta fue eliminada con exito!", "Tarjeta eliminada");
      this.obtenerTarjetas();
    }, error => {
    console.log(error);

    //this.listTarjetas.splice(index, 1); se elimino
    //this.toastr.error('La tarjeta fue eliminada con exito!','tarjeta eliminada'); se elimino
  })
}*/

editarTarjeta(tarjeta: any){
  this.accion = "Editar";
  this.id = tarjeta.id;

  this.form.patchValue({
    titular : tarjeta.titular,
    numeroTarjeta: tarjeta.numeroTarjeta,
    fechaExpiracion: tarjeta.fechaExpiracion,
    cvv: tarjeta.cvv
  })
}

}
