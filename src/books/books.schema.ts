
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Book {
    @Field()
    id!: string;

    @Field({ nullable: true })
    name?: string | null;
}

export interface IQuery {
    getBook(id: string): Book | null;
    getBooks(context: any): Promise<(Book | null)[] | null>;
}
