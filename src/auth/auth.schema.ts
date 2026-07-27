import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Auth {
    @Field({ nullable: true })
    given_name?: string | null;

    @Field({ nullable: true })
    family_name?: string | null;

    @Field({ nullable: true })
    email?: string | null;

    @Field({ nullable: true })
    iat?: Date | null;

    @Field({ nullable: true })
    exp?: Date | null;
}

export interface AuthServiceResponse {
    access_token: string;
    expires_in: number;
    refresh_expires_in: number;
    refresh_token: string;
    token_type: string;
    id_token: string;
    'not-before-policy': number;
    session_state: string;
    scope: string;
}

export interface IQuery {
    login(username: string, password: string): Promise<Auth | null>;
}
