import { Args, Query, Resolver } from '@nestjs/graphql';
import { Auth, AuthServiceResponse, IQuery } from './auth.schema';
import { AUTH_SERVICE_CLIENT, AUTH_SERVICE_REALM, AUTH_SERVICE_URL } from '../utils/const';
import { jwtDecode } from 'jwt-decode';

@Resolver(() => Auth)
export class AuthResolver implements IQuery {
  @Query(() => Auth, { nullable: true })
  async login(
    @Args('username') username: string,
    @Args('password') password: string,
  ): Promise<Auth | null> {
    const URL = `${AUTH_SERVICE_URL}/realms/${AUTH_SERVICE_REALM}/protocol/openid-connect/token`
    
   const response = await fetch(URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `username=${username}&password=${password}&grant_type=password&client_id=${AUTH_SERVICE_CLIENT}&scope=openid`
        }).then(res => res.json())
        .catch(err => {
            console.error('Error fetching auth service response:', err);
            throw new Error('Failed to fetch auth service response');
        }) as AuthServiceResponse;
        console.log(response)
        const decodedToken = jwtDecode<Auth>(response.access_token);
        const auth:Auth = {...decodedToken}

        return new Promise(resolve => resolve(auth));
  }
}