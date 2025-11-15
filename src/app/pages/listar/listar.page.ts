import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SteamService } from '../../services/steam.service';
import { MudaCorDirective } from '../../directives/muda-cor.directive';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { Subscription } from 'rxjs';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonFooter,
  IonSpinner,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { search, alertCircleOutline, searchOutline, gameControllerOutline } from 'ionicons/icons';

@Component({
  selector: 'app-listar',
  templateUrl: 'listar.page.html',
  styleUrls: ['listar.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonInput,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonFooter,
    IonSpinner,
    IonIcon,
    CommonModule,
    FormsModule,
    RouterLink,
    MudaCorDirective,
    TruncatePipe,
  ],
})
export class ListarPage implements OnDestroy {
  searchTerm = '';
  results: any[] = [];
  loading = false;
  error: string | null = null;
  hasSearched = false;
  private searchSubscription?: Subscription;

  constructor(private steam: SteamService) {
    addIcons({ search, alertCircleOutline, searchOutline, gameControllerOutline });
  }

  ngOnDestroy() {
    // Cancela requisição em andamento ao destruir o componente
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  doSearch() {
    const q = this.searchTerm.trim();
    if (!q) {
      this.results = [];
      this.hasSearched = false;
      this.error = null;
      return;
    }

    // Cancela requisição anterior se houver
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }

    this.loading = true;
    this.error = null;
    this.hasSearched = true;

    this.searchSubscription = this.steam.search(q).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.results = res?.items || [];
        if (this.results.length === 0) {
          this.error = null;
        }
        this.searchSubscription = undefined;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.message || 'Não foi possível buscar os jogos. Verifique sua conexão e tente novamente.';
        this.results = [];
        this.searchSubscription = undefined;
        console.error('Search error', err);
      }
    });
  }
}
