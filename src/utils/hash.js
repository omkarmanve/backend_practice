const bcrypt = require('bcryptjs');

async function hashPassword(planpassword){
    const salt = await bcrypt.genSalt(10);

    return await bcrypt.hash(planpassword, salt);   
}

async function comparePassword(planpassword, hashedPassword){
    return await bcrypt.compare(planpassword, hashedPassword);
}

module.exports = {hashPassword, comparePassword};   