const users = new Map();

function getUser(id) {
    if (!users.has(id)) {
        users.set(id, {
            balance: 0,
            stats: {
                wins: 0,
                losses: 0,
                wagered: 0
            }
        });
    }
    return users.get(id);
}

function updateUser(id, data) {
    users.set(id, data);
}

function getAllUsers() {
    return users;
}

module.exports = {
    getUser,
    updateUser,
    getAllUsers
};