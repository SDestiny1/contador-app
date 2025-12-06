import { Component, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonIcon,
  IonList,
  IonLabel,
  IonItemOptions,
  IonItemSliding,
  IonItemOption,
  ReorderEndCustomEvent,
  IonReorder,
  IonReorderGroup,
} from "@ionic/angular/standalone";
import { addIcons } from "ionicons";
import { addOutline, trashOutline } from "ionicons/icons";
import { Alert } from "src/app/services/alert";
import { Preferences } from "@capacitor/preferences";

@Component({
  selector: "app-home",
  templateUrl: "home.page.html",
  styleUrls: ["home.page.scss"],
  imports: [
    IonReorderGroup,
    IonReorder,
    IonItemOption,
    IonItemOptions,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    FormsModule,
    IonIcon,
    IonList,
    IonLabel,
    IonItemSliding,
  ],
})
export class HomePage {
  task: string = "";
  tasks: string[] = [];
  private readonly KEY_TASK = "local_key_task";

  private deleteTask(taskRemove: string) {
    let index = this.tasks.findIndex((task) => task === taskRemove);
    this.tasks.splice(index, 1);
  }

  public alertService: Alert = inject(Alert);

  constructor() {
    addIcons({
      addOutline,
      trashOutline,
    });
  }

  addTask() {
    this.tasks.push(this.task);
    console.log(this.tasks);
    this.alertService.showAlert("Exito", "Tarea agregada");
    this.task = "";
  }

  confirmDelete(task: string) {
    this.alertService.confirmAlert(
      "Aviso",
      `Desea borrar la tarea? ${task}`,
      () => this.deleteTask(task),
      "No",
      "SI"
    );
  }

  actualizarPosiciones(event: ReorderEndCustomEvent) {
    console.log("El arreglo antes del cambio:", this.tasks);
    this.tasks = event.detail.complete(this.tasks);
    console.log("El arreglo despues del cambio", this.tasks);
  }

  async ionViewWillEnter() {
    const taskPreferences = await Preferences.get({ key: this.KEY_TASK });

    if (taskPreferences.value) {
      const tasks = JSON.parse(taskPreferences.value);
      if (Array.isArray(tasks)) {
        this.tasks = tasks;
      }
    }
  }

  saveTaskOnLocal() {
    Preferences.set({
      key: this.KEY_TASK,
      value: JSON.stringify(this.tasks),
    });
  }
}
