import React from "react";
const Users = () => {
    const [userLogs, setUserLogs] = React.useState(JSON.parse(localStorage.getItem('userLogs')) || [])
    const deleteUserLog = (index) => {
// can use any unique identifier, but using index for time saving
const updatedUserLogs = userLogs
updatedUserLogs.splice(index, 1)
        setUserLogs(updatedUserLogs)
        localStorage.setItem('userLogs', JSON.stringify(updatedUserLogs))
    }
    
    return (
        <>
            <div className="p-6">User Management</div>
            {
                userLogs.map((userLog, index) => (
                    <>
                        {userLog.loginTime}
                        {userLog.tokenName}
                        {userLog.username}
                        {userLog.role}
                        {userLog.ipAddress}
                        <button onClick={() => deleteUserLog(index)}>delete</button>
                        <br />
                    </>
                ))
            }
        </>
    )

}
export default Users;
