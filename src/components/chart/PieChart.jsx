

import { Box, Typography } from '@mui/material';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const COLORS = [
    '#42A5F5', // Light Blue
    '#66BB6A', // Green
    '#FFA726', // Orange
    '#AB47BC', // Purple
    '#EF5350', // Red
    '#26C6DA', // Cyan
    '#78909C'  // Blue Grey
];

const MyPieChart = ({ piedata }) => {
    const data = [
        { id: 3, value: piedata?.totalNgo, name: 'Total Ngos' },
        { id: 4, value: piedata?.totalUrgent, name: 'Total Event' },
        { id: 5, value: piedata?.totalUsers, name: 'Total Users' },
        { id: 6, value: piedata?.totalVerifiedNgo, name: 'Total Verified' },
        { id: 7, value: piedata?.totalunVerifedNgo, name: 'Total UnVerifed Ngo' }
    ];
    return (
        <Box sx={{}}>
            <Typography variant="h7" gutterBottom sx={{
                fontWeight: 'bold',
                color: 'var(--textColor)',

            }}>
                Ngo and Users Data
            </Typography>
            <ResponsiveContainer width="100%" height={370}>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={140}
                        paddingAngle={5}
                        cornerRadius={5}
                        startAngle={-130}
                        endAngle={150}
                        border={1}
                        dataKey="value"
                        label={
                            ({ name, value }) => `${name}: ${(value).toFixed(0)}`
                        }
                    >
                        {data?.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
        </Box >
    )
};
export default MyPieChart;

