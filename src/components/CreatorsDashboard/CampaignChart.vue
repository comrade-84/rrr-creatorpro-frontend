// Temporary file for CampaignChart.vue
<template>
  <div class="h-[300px]">
    <Line 
      :data="chartConfig"
      :options="chartOptions"
    />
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
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export default {
  name: 'CampaignChart',
  components: {
    Line
  },
  props: {
    chartData: {
      type: Array,
      required: true
    }
  },
  computed: {
    chartConfig() {
      return {
        labels: this.chartData.map(item => item.month),
        datasets: [
          {
            label: 'Campaign Performance',
            data: this.chartData.map(item => item.value),
            borderColor: '#8B5CF6',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            tension: 0.4,
            pointBackgroundColor: '#8B5CF6'
          }
        ]
      }
    },
    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.1)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    }
  }
}
</script>