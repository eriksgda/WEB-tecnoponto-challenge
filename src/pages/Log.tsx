import './Log.css'

import { useEffect, useState } from "react";
import { getAllLogs } from "../services/ApiService";

import type { LogDTO } from "../DTOs/LogDTO";

export function Log() {
    const [logs, setLogs] = useState<LogDTO[]>([]);

    useEffect(() => {
        async function showLogs() {
            const response = await getAllLogs()
            setLogs(response)
        }

        showLogs()
    }, [])
    
    return (
        <>
            {logs.map((log) => (
                <div key={log.id} className="log-content">
                    <p>ID: {log.id}</p>
                    <p>BUSCA: {log.searchText}</p>
                    <p>IP: {log.ipAddress}</p>
                    <p>DATA: {log.searchedAt}</p>
                </div>
            ))}
        </>
    );
}