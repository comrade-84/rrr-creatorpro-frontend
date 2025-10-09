<template>
  <div class="h-[250px] sm:h-[300px] w-full">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

export default {
  name: 'EarningsChart',
  components: { Line },
  props: {
    data: {
      type: Array,
      required: true,
    },
  },
  computed: {
    chartData() {
      return {
        labels: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
        datasets: [
          {
            data: this.data,
            borderColor: '#3B82F6',
            backgroundColor: '#3B82F6',
            tension: 0.4,
            pointRadius: 6,
            pointBackgroundColor: '#FFFFFF',
            pointBorderWidth: 2,
          },
        ],
      }
    },
    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: '#1F2937',
            padding: 12,
            bodyFont: {
              size: 14,
            },
            callbacks: {
              label: function (context) {
                return `$${context.parsed.y}`
              },
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              display: true,
              color: '#E5E7EB',
            },
            ticks: {
              callback: function (value) {
                return value === 0 ? '0' : value
              },
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
      }
    },
  },
}
</script>
