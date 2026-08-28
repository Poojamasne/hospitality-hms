import React from 'react';
import { ArrowUpRight, BedDouble, Building2, HeartPulse, MoreHorizontal, Users } from 'lucide-react';
import { activities } from '../../data/mockData';
import { Status } from '../shared/Status';
export function Dashboard({ onAction }) 
{ return <><section className="kpi-grid">
    {[["Today's OPD Patients",'84','↑ 12.5%','teal',Users],
    ['Total IPD Patients','32','↑ 4.2%','blue',BedDouble],
    ['ICU Patients','07','2 critical','red',HeartPulse],
    ['Available Beds','18','of 50 total','gold',Building2]].map(([label,value,trend,color,Icon]) => 
    <div className="kpi-card" key={label}>
        <div className={`kpi-icon ${color}`}><Icon size={19} />
        </div><div className="kpi-label">{label}</div>
        <div className="kpi-value">{value}</div>
        <div className="kpi-trend">{trend}</div>
        <div className="sparkline">
            <i /><i /><i /><i /><i /><i /><i />
        </div>
        </div>
    )}
    </section>
    <div className="content-grid">
        <section className="panel trend-panel">
            <div className="panel-head">
                <div><h3>Patient flow</h3>
                <p>Daily registrations across departments</p>
                </div><div className="segmented">
                    <button className="selected">OPD</button>
                    <button>IPD</button><button>ICU</button>
                    </div></div><div className="chart-wrap">
                        <div className="y-axis">
                            <span>100</span>
                            <span>75</span>
                            <span>50</span>
                            <span>25</span>
                            <span>0</span>
                        </div>
                        <div className="chart">
                            <div className="grid-lines" />
                            <svg viewBox="0 0 600 220" preserveAspectRatio="none">
                                <path d="M0 175 C50 155 65 165 100 135 S160 150 200 115 S250 120 300 95 S350 118 400 80 S460 115 500 63 S555 86 600 35" fill="none" stroke="#0e8c80" strokeWidth="3" />
                                <path d="M0 175 C50 155 65 165 100 135 S160 150 200 115 S250 120 300 95 S350 118 400 80 S460 115 500 63 S555 86 600 35 L600 220 L0 220Z" fill="url(#fade)" opacity=".22" /><defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#0e8c80" /><stop offset="1" stopColor="#0e8c80" stopOpacity="0" /></linearGradient></defs></svg><div className="x-axis"><span>Mon 19</span><span>Tue 20</span><span>Wed 21</span><span>Thu 22</span><span>Fri 23</span><span>Sat 24</span><span>Sun 25</span></div></div></div></section><section className="panel occupancy"><div className="panel-head"><div><h3>Bed occupancy</h3><p>Current hospital capacity</p></div><button className="text-btn" onClick={() => onAction('Bed management opened')}>View beds <ArrowUpRight size={14} /></button></div><div className="donut-row"><div className="donut"><div><b>64%</b><span>occupied</span></div></div><div className="legend"><span><i className="dot teal" />Occupied <b>32</b></span><span><i className="dot pale" />Available <b>18</b></span><span><i className="dot gold" />Reserved <b>04</b></span></div></div><div className="capacity-line"><span><b>32</b> occupied beds</span><span>50 total</span></div><div className="progress"><i style={{ width: '64%' }} /></div></section></div><div className="panel activity-panel"><div className="panel-head"><div><h3>Today's activity</h3><p>Live updates from across the hospital</p></div><button className="icon-btn"><MoreHorizontal size={19} /></button></div><div className="table-scroll"><table><thead><tr><th>TIME</th><th>PATIENT</th><th>DEPARTMENT</th><th>ACTIVITY</th><th>STATUS</th></tr></thead><tbody>{activities.map((row) => <tr key={row[0]}><td className="muted">{row[0]}</td><td><b>{row[1]}</b></td><td>{row[2]}</td><td>{row[3]}</td><td><Status value={row[4]} /></td></tr>)}</tbody></table></div></div></> }
