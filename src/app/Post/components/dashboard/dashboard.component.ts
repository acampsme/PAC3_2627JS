import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import type { Chart as ChartJS, ChartData, ChartOptions } from 'chart.js';
import { AppState } from 'src/app/app.reducers';
import * as PostsAction from '../../actions';
import { PostDTO } from '../../models/post.dto';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('reactionsChart') private chartCanvas!: ElementRef<HTMLCanvasElement>;

  posts: PostDTO[];
  numLikes: number;
  numDislikes: number;
  chartError = '';
  chartData: ChartData<'bar'> = {
    labels: ['Likes', 'Dislikes'],
    datasets: [
      {
        label: 'Post reactions',
        data: [0, 0],
        backgroundColor: ['#3f51b5', '#e85d75'],
        borderRadius: 6,
        maxBarThickness: 80,
      },
    ],
  };
  readonly chartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { precision: 0 },
      },
    },
  };
  private chart: ChartJS<'bar'> | null = null;
  private destroyed = false;

  constructor(private store: Store<AppState>, private destroyRef: DestroyRef) {
    this.posts = new Array<PostDTO>();
    this.numLikes = 0;
    this.numDislikes = 0;

    this.store
      .select('posts')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((posts) => {
        this.posts = posts.posts;
        this.numLikes = 0;
        this.numDislikes = 0;
        this.posts.forEach((post) => {
          this.numLikes = this.numLikes + post.num_likes;
          this.numDislikes = this.numDislikes + post.num_dislikes;
        });
        this.chartData.datasets[0].data = [this.numLikes, this.numDislikes];
        this.chart?.update();
      });
  }

  ngOnInit(): void {
    this.loadPosts();
  }

  ngAfterViewInit(): void {
    void this.createChart();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.chart?.destroy();
  }

  private loadPosts(): void {
    this.store.dispatch(PostsAction.getPosts());
  }

  private async createChart(): Promise<void> {
    try {
      const { Chart, BarController, BarElement, CategoryScale, LinearScale, Tooltip } =
        await import('chart.js');

      if (this.destroyed) {
        return;
      }

      Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);
      this.chart = new Chart(this.chartCanvas.nativeElement, {
        type: 'bar',
        data: this.chartData,
        options: this.chartOptions,
      });
    } catch (error) {
      console.error('Unable to load the dashboard chart.', error);
      this.chartError = 'The engagement chart could not be loaded.';
    }
  }
}
