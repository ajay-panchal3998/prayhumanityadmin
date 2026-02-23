import React, { useEffect, useState, useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import { useSelector } from "react-redux";

const NewUsersChart = ({ dates, ngosData }) => {
    const mode = useSelector((state) => state.Theme.themeMode);

    const baseOptions = useMemo(() => ({

        chart: {
            type: "line",
            height: 350,
            zoom: {
                enabled: true
            },
            toolbar: {
                show: true
            }
        },
        title: {
            text: "New Users and NGOs Over Time",
            align: "left",
            style: {
                color: 'var(--textColor)',
                fontSize: '16px',
                fontWeight: 'bold'
            }
        },
        stroke: {
            curve: "smooth",
            width: 3,
            colors: ['#4e6aff', '#008000'],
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
                text: "Count",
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
            enabled: true,
            theme: mode === 'dark' ? 'dark' : 'light'
        },
        legend: {
            show: true,
            position: 'top',
            horizontalAlign: 'right',
            labels: {
                colors: 'var(--textColor)',
            }
        }
    }), [mode]);

    const [state, setState] = useState({
        series: [
            {
                name: "New Users",
                data: [],
            },
            {
                name: "New NGOs", // Second series for NGOs
                data: [],
            },
        ],
        options: baseOptions
    });

    useEffect(() => {
        let formattedUsersData = [];
        if (dates && Array.isArray(dates)) {
            formattedUsersData = dates.map(item => ({
                x: new Date(item.registration_date).getTime(),
                y: item.total_users,
            }));
        }

        let formattedNgosData = [];
        if (ngosData && Array.isArray(ngosData)) {
            formattedNgosData = ngosData.map(item => ({
                x: new Date(item.registration_date).getTime(), // Assuming similar date field for NGOs
                y: item.total_ngos, // Assuming a total_ngos field
            }));
        }

        setState(prevState => ({
            ...prevState,
            series: [
                {
                    name: "New Users",
                    data: formattedUsersData,
                },
                {
                    name: "New NGOs",
                    data: formattedNgosData,
                },
            ],
            options: {
                ...prevState.options,
                ...baseOptions // Merge base options on update
            }
        }));
    }, [dates, ngosData, baseOptions]); // Add baseOptions to dependency array

    return (
        <div className="bg-shade rounded-lg p-4">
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

export default NewUsersChart;