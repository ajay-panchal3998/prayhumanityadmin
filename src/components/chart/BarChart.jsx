import React, { useEffect, useState, useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import { useSelector } from "react-redux";

const BarChart = ({ dates }) => {
    const mode = useSelector((state) => state.Theme.themeMode);

    const baseOptions = useMemo(() => ({
        chart: {
            type: "bar",
            height: 350,
            toolbar: {
                show: true
            }
        },
        plotOptions: {
            bar: {
                borderRadius: 6,
                borderRadiusApplication: 'end',
                columnWidth: '60%',
                distributed: false,
            }
        },
        colors: ['#4e6aff'],
        title: {
            text: "Total Donation",
            align: "left",
            style: {
                color: 'var(--textColor)',
                fontSize: '16px',
                fontWeight: 'bold'
            }
        },
        xaxis: {
            type: "datetime",
            labels: {
                style: {
                    colors: 'var(--textColor)',
                }
            },
            axisBorder: {
                show: true,
                color: 'var(--tableBorder)'
            },
            axisTicks: {
                color: 'var(--tableBorder)'
            }
        },
        yaxis: {
            title: {
                text: "Amount(₹)",
                style: {
                    color: 'var(--textColor)'
                }
            },
            labels: {
                style: {
                    colors: 'var(--textColor)'
                }
            }
        },
        grid: {
            borderColor: 'var(--tableBorder)',
            strokeDashArray: 4
        },
        tooltip: {
            theme: mode === 'dark' ? 'dark' : 'light'
        },
        dataLabels: {
            enabled: false
        }

    }), [mode]);

    const [series, setSeries] = useState([{
        name: "Total Donation",
        data: [],
    }]);

    useEffect(() => {
        if (dates?.length) {
            const formattedData = dates.map(item => ({
                x: new Date(item.date).getTime(),
                y: item.total_donation,
            }));

            setSeries([{
                name: "Total Donation",
                data: formattedData,
            }]);
        }
    }, [dates]);

    return (
        <div className="bg-shade rounded-lg p-4">
            <ReactApexChart
                options={baseOptions}
                series={series}
                type="bar"
                height={350}
            />
        </div>
    );
};

export default BarChart;