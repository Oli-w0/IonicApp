import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonButtons, IonBackButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-leinster-counties',
  templateUrl: './leinster-counties.page.html',
  styleUrls: ['./leinster-counties.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonBackButton,
    IonButtons
  ]
})
export class LeinsterCountiesPage {

  counties: string[] = [
    "Carlow", "Dublin", "Kildare",
    "Kilkenny", "Laois", "Longford",
    "Louth", "Meath", "Offaly",
    "Westmeath", "Wexford", "Wicklow"
  ];

}