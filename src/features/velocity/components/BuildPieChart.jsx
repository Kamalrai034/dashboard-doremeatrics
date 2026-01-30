import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { useMemo } from 'react';
import { useVelocity } from '../context/VelocityContext';

const BuildPieChart = () => {
  const { data, selectedApp, setSelectedApp } = useVelocity();

  const options = useMemo(() => {
    const isDrilled = selectedApp !== 'All';
    const chartData = isDrilled 
      ? data.find(a => a.appName === selectedApp).services.map(s => ({
          name: s.serviceName, y: s.builds.pass + s.builds.fail
        }))
      : data.map(app => ({
          name: app.appName, y: app.services.reduce((acc, s) => acc + s.builds.pass + s.builds.fail, 0)
        }));

    return {
      chart: { type: 'pie', height: 300 },
      title: { text: '' },
      plotOptions: {
        pie: {
          innerSize: '60%',
          cursor: 'pointer',
          point: { events: { click: function() { if(!isDrilled) setSelectedApp(this.name); } } },
          dataLabels: { enabled: true, format: '{point.name}: {point.percentage:.1f}%' }
        }
      },
      series: [{ name: 'Builds', data: chartData, colorByPoint: true }]
    };
  }, [data, selectedApp, setSelectedApp]);

  return <HighchartsReact highcharts={Highcharts} options={options} />;
};

export default BuildPieChart;