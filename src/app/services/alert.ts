import { inject, Injectable } from "@angular/core";
import { AlertController } from "@ionic/angular";

@Injectable({
  providedIn: "root",
})
export class Alert {
  private alertController: AlertController = inject(AlertController);

  async showAlert(headerText: string, messageText: string) {
    const alert = await this.alertController.create({
      header: headerText,
      message: messageText,
      buttons: ["Action"],
    });
    await alert.present();
  }

  async confirmAlert(
    header: string,
    message: string,
    funcionOk: Function,
    cancelText: string = "Cancelar",
    confirmText: string = "Aceptar"
  ) {
    const alert = await this.alertController.create({
      header: header,
      message: message,
      buttons: [
        {
          text: cancelText,
          role: "cancel",
        },
        {
          text: "confirm",
          handler: () => {
            funcionOk();
          },
        },
      ],
    });
    await alert.present();
  }
}
