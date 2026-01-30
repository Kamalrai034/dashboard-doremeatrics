import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const BuildTrendChart = ({ data }) => {
  const options = {
    chart: { type: 'column', height: 300 },
    title: { text: '' },
    xAxis: { categories: data.timePeriods, title: { text: 'time' }, lineColor: '#D9D9D9', tickColor: '#D9D9D9' },
    yAxis: { min: 0, title: { text: 'No.. of builds' }, stackLabels: { enabled: false }, gridLineWidth: 0, 
      lineWidth: 1, lineColor: '#D9D9D9' },
    // legend: { align: 'center', verticalAlign: 'bottom', layout: 'horizontal' },
    legend: { 
      align: 'center', 
      verticalAlign: 'bottom', 
      layout: 'horizontal',
      itemStyle: { color: '#595959', fontWeight: '400' },
      symbolRadius: 4
    },
    plotOptions: {
      column: {
        stacking: 'normal',
        borderRadius: 4, 
        dataLabels: { enabled: false },
        pointWidth: 27,
        borderWidth: 0 
      }
    },
    series: [
      {
        name: 'Build Successful',
        data: data.applications[0].passed,
        color: {
          linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
          stops: [[0, '#1890FF'], [1, '#69C0FF']] // Blue gradient
        }
      },
      {
        name: 'Build Failed',
        data: data.applications[0].failed,
        color: {
          linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
          stops: [[0, '#FF4D4F'], [1, '#FFA39E']] // Red/Orange gradient
        }
      },
    ],
    credits: { enabled: false }
  };

  return <HighchartsReact highcharts={Highcharts} options={options} />;
};

export default BuildTrendChart;