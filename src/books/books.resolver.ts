import { Args, Context, Query, Resolver } from "@nestjs/graphql";
import { Book } from "./books.schema";
import type { IQuery } from "./books.schema";
import { Inject } from "@nestjs/common";
import type { ClientGrpc } from "@nestjs/microservices/interfaces/client-grpc.interface";
import { BOOKS_CATALOG_SERVICE } from "../utils/const";
import { Metadata } from '@grpc/grpc-js';
import { BookGrpcServiceClient } from "./books.interface";
import { lastValueFrom } from "rxjs";

@Resolver(() => Book)
export default class BooksResolver implements IQuery {
    private bookGrpcService!: BookGrpcServiceClient;

    constructor(@Inject(BOOKS_CATALOG_SERVICE) private client: ClientGrpc) { }

    // Initialize the gRPC service client mapping
    onModuleInit() {
        this.bookGrpcService = this.client.getService<BookGrpcServiceClient>('BookGrpcService');
    }
    @Query(() => Book, { nullable: true })
    getBook(@Args('id') id: string): Book | null {
        console.log(id)
        const book: Book = {
            id,
            name: "Book " + id
        };
        return book;
    }

    @Query(() => [Book], { nullable: true })
    async getBooks(@Context() context: any): Promise<(Book | null)[] | null> {
        const authHeader = context.req?.headers?.authorization;
        const metadata = new Metadata();
        metadata.add('Authorization', authHeader);
   
        return ((await lastValueFrom(this.bookGrpcService.requestBooks({}, metadata))).books || [])
        .map((b) => ({ id: b.id, name: b.name }));
    }
}