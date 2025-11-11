function signup(userName){
    let users=["poojitha","sai","ram"];
    if(users.includes(userName)){
        return "User Already Registered, Please Login";
    }else{
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}