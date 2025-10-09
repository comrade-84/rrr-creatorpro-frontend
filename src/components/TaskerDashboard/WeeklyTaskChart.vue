<template>
  <div class="h-[250px] sm:h-[300px] w-full">
    <Bar :data="chartData" :options="chartOptions" ref="barChart" />
  </div>
</template>

<script>
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default {
  name: 'WeeklyTaskChart',
  components: { Bar },
  props: {
    data: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      gradient: null,
    }
  },
  mounted() {
    this.$nextTick(() => {
      if (this.$refs.barChart) {
        const chartInstance = this.$refs.barChart.chart
        const ctx = chartInstance.ctx
        const gradient = ctx.createLinearGradient(0, 0, 0, chartInstance.height)
        gradient.addColorStop(0, 'rgba(168, 85, 247, 0.4)') // Light purple at top
        gradient.addColorStop(1, 'rgba(168, 85, 247, 1)') // Solid purple at bottom
        this.gradient = gradient
        // Force chart update
        chartInstance.update()
      }
    })
  },
  computed: {
    chartData() {
      return {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        datasets: [
          {
            data: this.data,
            backgroundColor: this.gradient || '#A855F7',
            borderRadius: {
              topLeft: 6,
              topRight: 6,
              bottomLeft: 0,
              bottomRight: 0,
            },
            borderSkipped: false,
            barThickness: 40,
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
            enabled: true,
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
            titleFont: {
              size: 14,
              weight: 'normal',
            },
            displayColors: false,
            callbacks: {
              title: function (context) {
                return context[0].label
              },
              label: function (context) {
                return `${context.parsed.y} tasks`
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
              drawBorder: false,
            },
            border: {
              display: false,
            },
            ticks: {
              stepSize: 7,
              padding: 10,
              color: '#6B7280',
            },
          },
          x: {
            grid: {
              display: false,
              drawBorder: false,
            },
            border: {
              display: false,
            },
            ticks: {
              padding: 5,
              color: '#6B7280',
            },
          },
        },
      }
    },
  },
}
</script>
