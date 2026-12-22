import './Races.css'
import Arrow from '../../assets/icons/down-arrow.png'
function Race(){
    const races = [{id:1, venue:'Quatar GP'},{id:2, venue:'Quatar GP'},{id:3, venue:'Quatar GP'},{id:4, venue:'Quatar GP'},{id:5, venue:'Quatar GP'},{id:6, venue:'Quatar GP'},{id:7, venue:'Quatar GP'}]
    return(
        <>
        <div className='heading-wrapper'>
            <h1> Results </h1>
            <h2>Quatar GP : Lusail circuit </h2>
        </div>
        <div className='time-table-container'>
            <table className='time-table'>
                <thead>
                    <tr>
                        <th className='time-table-header'>Session</th>
                        <th className='time-table-header'>Time</th>
                    </tr>
                </thead>
                <tbody className='time-data'>
                    <tr>
                        <td className='time-table-data'>Free Practice 01</td>
                        <td className='time-table-data'>2026 / 11 / 25  19:30 </td>
                    </tr>
                     <tr>
                        <td className='time-table-data'>Free Practice 02</td>
                        <td className='time-table-data'>2026 / 11 / 25  19:30 </td>
                    </tr>
                     <tr>
                        <td className='time-table-data'>Free Practice 03</td>
                        <td className='time-table-data'>2026 / 11 / 25  19:30 </td>
                    </tr>
                     <tr>
                        <td className='time-table-data'>Sprint</td>
                        <td className='time-table-data'>2026 / 11 / 25  19:30 </td>
                    </tr>
                     <tr>
                        <td className='time-table-data'>Qualifying</td>
                        <td className='time-table-data'>2026 / 11 / 25  19:30 </td>
                    </tr>
                     <tr>
                        <td className='time-table-data'>Grand Prix</td>
                        <td className='time-table-data'>2026 / 11 / 25  19:30 </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div className='race-results-wrapper'>
            <h1> Race Results </h1>
            <div className='all-race-container'>
                { races.map((races) => (  
                <div className='race-container'>
                    <p className='race-name'>Last vegas</p>
                    <img className= 'collapse-btn' onClick={() => toggleRace(races.id)} src={Arrow}/>
                </div>
                ))}
            </div>
        </div>
        </>
    )
}
export default Race