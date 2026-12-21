import './Races.css'
function Race(){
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
        </div>
        </>
    )
}
export default Race