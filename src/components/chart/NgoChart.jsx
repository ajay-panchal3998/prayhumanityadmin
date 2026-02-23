import React, { useEffect, useState, useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import { useSelector } from "react-redux";

const NewNgoChart = ({ dates }) => {
    const mode = useSelector((state) => state.Theme.themeMode);

    // Memoize the base options to prevent unnecessary recalculations
    const baseOptions = useMemo(() => ({
        chart: {
            type: "line",
            height: 350,
        },
        title: {
            text: "New Users Over Time",
            align: "left",
            style: {
                color: 'var(--textColor)',
                fontSize: '16px',
                fontWeight: 'bold'
            }
        },
        stroke: {
            curve: "smooth",
            width: 2,
            colors: ['var(--primary)'],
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
                text: "Number of Users",
                style: {
                    color: 'var(--textColor)'
                }
            },
            labels: {
                style: {
                    colors: 'var(--textColor)'
                }
            },
            axisBorder: {
                show: true,
                color: 'var(--tableBorder)'
            }
        },
        grid: {
            borderColor: 'var(--tableBorder)',
            strokeDashArray: 4
        },
        tooltip: {
            theme: mode === 'dark' ? 'dark' : 'light'
        }
    }), [mode]);

    const [state, setState] = useState({
        series: [
            {
                name: "New Users",
                data: [],
            },
        ],
        options: baseOptions
    });

    useEffect(() => {
        if (dates && Array.isArray(dates)) {
            const formattedData = dates.map(item => ({
                x: new Date(item.registration_date).getTime(),
                y: item.total_ngos,
            }));

            setState(prevState => ({
                ...prevState,
                series: [
                    {
                        name: "New Users",
                        data: formattedData,
                    },
                ],
                options: {
                    ...prevState.options,
                    ...baseOptions
                }
            }));
        }
    }, [dates]);

    return (
        <div className="bg-shade rounded-lg p-4"
        >
            <div id="chart">
                <ReactApexChart
                    options={state.options}
                    series={state.series}
                    type="line"
                    height={350}
                />
            </div>
        </div>
    );
};

export default NewNgoChart;