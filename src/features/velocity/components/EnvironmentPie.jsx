// src/features/velocity/components/EnvironmentPie.jsx
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { useMemo } from 'react';

const EnvironmentPie = ({ data }) => {
  const chartOptions = useMemo(() => {
    // Transform mockEnvData into Highcharts format
    // We aggregate all sub-environments for the static view
    const seriesData = data.flatMap(master => 
      master.subEnvs.map(sub => ({
        name: sub.name,
        y: sub.builds.pass + sub.builds.fail
      }))
    );

    return {
      chart: { type: 'pie', height: 350, backgroundColor: 'transparent' },
      title: { text: '' },
      tooltip: { pointFormat: 'Builds: <b>{point.y}</b>' },
      plotOptions: {
        pie: {
          innerSize: '0%', // Solid pie chart
          allowPointSelect: false, // Disable interaction
          cursor: 'default',
          dataLabels: {
            enabled: true,
            format: '{point.name}: {point.y}',
            connectorShape: 'fixedOffset',
            distance: 30, // Distance of labels from the pie
            style: {
              fontSize: '10px',
              fontWeight: '500',
              color: '#595959',
              textOutline: 'none'
            }
          }
        }
      },
      credits: { enabled: false },
      series: [{
        name: 'Environments',
        colorByPoint: true,
        data: seriesData
      }]
    };
  }, [data]);

  return <HighchartsReact highcharts={Highcharts} options={chartOptions} />;
};

export default EnvironmentPie;