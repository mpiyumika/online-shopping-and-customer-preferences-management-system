import React from 'react';
import {Link} from 'react-router-dom';
import {Box, Paper, TextField, Button, Typography} from '@mui/material';

const Login = () => {

    return(
        <Box 
           sx={{
            minHeight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor : 'rgba(240, 211, 211, 0.8)',
            padding: '25px',

           }}
        >

            <Paper 
             elevation={4}

             sx={{
                width: '100%',
                maxWidth: '450px',
                padding: '40px !important',
                borderRadius: '20px  !important',
                backgroundColor: '#ffffff !important',
                boxShadow: '0 8px 25px rgba(166, 77, 101, 0.15) !important',
             }}
             
            >

                <Typography 
                   variant='h4' 

                   sx={{
                    textAlign:'center',
                    color: '#a64d65',
                    fontWeight: 'bold !important',
                    marginBottom: '12px !important',
                   }}
                >
                    Welcome Back!
                </Typography>

                <Typography 

                  sx={{
                    textAlign: 'center',
                    color: '#777',
                    fontSize: '15px !important',
                    lineHeight: '1.6 !important',
                    marginBottom: '25px !important',
                  }}
                
                >
                    Login to your beauty account
                </Typography>

                <form>
                    
                    <TextField 
                       fullWidth
                       label="Email Address"
                       type='email'
                       margin='normal'
                       required
                       />

                    <TextField
                       fullWidth
                       label="Password"
                       type='password'
                       margin='normal'
                       required
                    />

                    <Box className="forgot-link" >
                        <Link to="/forgot-password">
                           Forgot Password?
                        </Link>
                    </Box>

                    <Button
                       fullWidth
                       variant='contained'
                       type='submit'
                       className='auth-button'
                    >
                        Login
                    </Button>

                </form>

                <Typography className="auth-footer">
                    Don't have an account?{' '}
                    <Link to="/register">
                      Create Account
                    </Link>
                </Typography>

            </Paper>

        </Box>
    );
};

export default Login;