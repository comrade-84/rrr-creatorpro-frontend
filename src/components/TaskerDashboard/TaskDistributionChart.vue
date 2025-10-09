<template>
  <div class="h-[250px] sm:h-[300px] w-full">
    <Pie :data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import { Pie } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend, Title)

export default {
  name: 'TaskDistributionChart',
  components: { Pie },
  props: {
    data: {
      type: Object,
      required: true,
    },
  },
  computed: {
    chartData() {
      return {
        labels: Object.keys(this.data),
        datasets: [
          {
            data: Object.values(this.data),
            backgroundColor: [
              'rgb(168, 85, 247)', // Purple for Follow
              'rgb(34, 197, 94)', // Green for Share
              'rgb(59, 130, 246)', // Blue for Comment
              'rgb(236, 72, 153)', // Pink for Like
            ],
            borderWidth: 0,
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
            position: 'right',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 20,
              font: {
                size: 12,
              },
            },
          },
          tooltip: {
            backgroundColor: 'white',
            titleColor: '#111827',
            bodyColor: '#111827',
            padding: 12,
            borderColor: '#E5E7EB',
            borderWidth: 1,
            bodyFont: {
              size: 14,
              weight: 'bold',
            },
            callbacks: {
              label: function (context) {
                return ` ${context.label}: ${context.parsed}%`
              },
            },
          },
        },
      }
    },
  },
}
</script>
