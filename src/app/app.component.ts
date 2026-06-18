import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonNote, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterOutlet, IonRouterLink } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { gridOutline, gridSharp, peopleOutline, peopleSharp, bookOutline, bookSharp, statsChartOutline, statsChartSharp, documentTextOutline, documentTextSharp, personOutline, personSharp, filmOutline, filmSharp } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [RouterLink, RouterLinkActive, IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonNote, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterLink, IonRouterOutlet],
})
export class AppComponent {
  public appPages = [
    { title: 'Dashboard', url: '/folder/dashboard', icon: 'grid' },
    { title: 'Students', url: '/students', icon: 'people' },
    { title: 'Subjects', url: '/subjects', icon: 'book' },
    { title: 'Grades', url: '/grades', icon: 'stats-chart' },
    { title: 'ReportCard', url: '/report-card', icon: 'document-text' },
    { title: 'User', url: '/user', icon: 'person' },
    { title: 'Movies', url: '/movies', icon: 'film' },
  ];

  constructor() {
    addIcons({ gridOutline, gridSharp, peopleOutline, peopleSharp, bookOutline, bookSharp, statsChartOutline, statsChartSharp, documentTextOutline, documentTextSharp, personOutline, personSharp, filmOutline, filmSharp });
  }
}
