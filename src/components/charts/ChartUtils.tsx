// This component will export shared chart configs or components
// This component will export shared chart configs or components

export const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-card border border-white/10 p-3 rounded-lg shadow-xl">
                <p className="text-sm font-medium text-white mb-1">{label}</p>
                <p className="text-xs text-primary">
                    {payload[0].name}: <span className="text-white font-bold">{payload[0].value}</span>
                </p>
            </div>
        );
    }
    return null;
};
