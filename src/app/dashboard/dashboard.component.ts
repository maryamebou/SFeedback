import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { ChartData } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit{

  stats: any;
  loading = true;
  error: string | null = null;

  
/*
  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getDashboardData().subscribe({
      next: (data) => {
        this.stats = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des statistiques.';
        this.loading = false;
      }
    });
  }*/
  categoryChartData: ChartData<'pie'> = { labels: [], datasets: [] };
  moduleChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  toneChartData: ChartData<'doughnut'> = { labels: [], datasets: [] };
  timelineChartData: ChartData<'line'> = { labels: [], datasets: [] };

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getDashboardData().subscribe({
      next: (data) => {
        this.stats = data;
        this.prepareCharts(data);
        this.loading = false;
      },
      error: () => {
        this.error = 'Erreur lors du chargement des statistiques.';
        this.loading = false;
      }
    });
  }

  prepareCharts(data: any): void {
    this.categoryChartData = {
      labels: Object.keys(data.categories),
      datasets: [{
        data: Object.values(data.categories),
        backgroundColor: ['#f87171', '#60a5fa', '#34d399', '#fbbf24', '#c084fc']
      }]
    };

    this.moduleChartData = {
      labels: Object.keys(data.modules),
      datasets: [{
        label: 'Modules',
        data: Object.values(data.modules),
        backgroundColor: '#60a5fa'
      }]
    };

    this.toneChartData = {
      labels: Object.keys(data.ton_dominant),
      datasets: [{
        data: Object.values(data.ton_dominant),
        backgroundColor: ['#facc15', '#f87171', '#34d399', '#60a5fa', '#d4d4d4']
      }]
    };
    this.timelineChartData = {
  labels: Object.keys(data.timeline),
  datasets: [{
    label: 'Feedbacks par jour',
    data: Object.values(data.timeline),
    borderColor: '#4f46e5',
    fill: false
  }]
};
  }





}
