import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SteamService } from '../../services/steam.service';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonBackButton,
  IonButtons,
  IonSpinner,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  documentTextOutline,
  informationCircleOutline,
  calendarOutline,
  peopleOutline,
  businessOutline,
  pricetagOutline,
  globeOutline,
  alertCircleOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-detalhes',
  templateUrl: 'detalhes.page.html',
  styleUrls: ['detalhes.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonBackButton,
    IonButtons,
    IonSpinner,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonIcon,
    CommonModule,
    RouterLink,
  ],
})
export class DetalhesPage {
  appid: string | null = null;
  details: any = null;
  loading = false;
  error: string | null = null;

  constructor(private route: ActivatedRoute, private steam: SteamService) {
    addIcons({
      documentTextOutline,
      informationCircleOutline,
      calendarOutline,
      peopleOutline,
      businessOutline,
      pricetagOutline,
      globeOutline,
      alertCircleOutline,
    });
    this.appid = this.route.snapshot.paramMap.get('appid');
    if (this.appid) this.loadDetails(this.appid);
  }

  loadDetails(appid: string) {
    this.loading = true;
    this.error = null;
    this.steam.getDetails(appid).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.details = res?.[appid];
        if (!this.details || !this.details.success) {
          this.error = 'Detalhes não disponíveis para este jogo.';
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.message || 'Erro ao carregar detalhes do jogo.';
        console.error(err);
      },
    });
  }
}
