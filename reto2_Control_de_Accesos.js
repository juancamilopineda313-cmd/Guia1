const verificarLogs = (ips, ipBuscar) => {
    return {
        totalLogs: ips.length,
        encontrada: ips.includes(ipBuscar)
    };
};

const registros = [
    "192.168.1.10",
    "192.168.1.11",
    "192.168.1.12",
    "10.0.0.5"
];

console.log(verificarLogs(registros, "uanito"));