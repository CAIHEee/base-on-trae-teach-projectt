<template>
  <div class="chart-container">
    <div ref="pieChartContainer" class="chart-item"></div>
    <div ref="lineChartContainer" class="chart-item"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  departmentData: {
    type: Array,
    default: () => []
  }
})

const pieChartContainer = ref(null)
const lineChartContainer = ref(null)
let pieChartInstance = null
let lineChartInstance = null

const initChart = () => {
  if (pieChartContainer.value) {
    pieChartInstance = echarts.init(pieChartContainer.value)
  }
  if (lineChartContainer.value) {
    lineChartInstance = echarts.init(lineChartContainer.value)
  }
  updateChart()
}

const updateChart = () => {
  if ((!pieChartInstance && !lineChartInstance) || !props.departmentData.length) return

  // Pie chart option
  const pieOption = {
    title: {
      text: '各部门人数统计(饼图)',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: '人数',
        type: 'pie',
        radius: '50%',
        data: props.departmentData.map(item => ({
          value: item.count,
          name: item.name
        })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  }

  // Line chart option
  const lineOption = {
    title: {
      text: '各部门人数统计(折线图)',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    xAxis: {
      type: 'category',
      data: props.departmentData.map(item => item.name)
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: props.departmentData.map(item => item.count),
        type: 'line',
        smooth: true
      }
    ]
  }

  if (pieChartInstance) {
    pieChartInstance.setOption(pieOption)
  }
  
  if (lineChartInstance) {
    lineChartInstance.setOption(lineOption)
  }
}

watch(() => props.departmentData, () => {
  updateChart()
}, { deep: true })

onMounted(() => {
  initChart()
  window.addEventListener('resize', () => {
    if (pieChartInstance) {
      pieChartInstance.resize()
    }
    if (lineChartInstance) {
      lineChartInstance.resize()
    }
  })
})
</script>

<style scoped>
.chart-container {
  display: flex;
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
}

.chart-item {
  width: 50%;
  height: 400px;
}
</style>