import React from 'react';

//todo Question no 2

// ! Question no 3 in the same class because of limit file submission.

class UserInfo extends React.Component
{
    constructor()
    {
        super();
        this.state={Userinfo:"John Doe"};
    }


render()
{
    return(
        <div>
            <h1>User Info: {this.state.Userinfo}</h1>



             <h1><font color="red">Hello User!! Prem Dasoriya Here.</font></h1>
                <h1><font color="blue">Working in React.js using npm modules.</font></h1>
                <h1><font color="green">React helps us to make single page website.</font></h1>
                <h1><font color="orange">React helps us to build a faster and more efficient website.
                    <br/>
                    <br/>
                    !!! THANK YOU !!!</font></h1>
        </div>
    );
}

}
export default UserInfo;



