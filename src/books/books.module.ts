import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ClientsModule, Transport } from '@nestjs/microservices';
import BooksResolver from './books.resolver';
import { BOOKS_CATALOG_SERVICE } from '../utils/const';
import { BooksController } from './books/books.controller';

@Module({
    imports: [
        GraphQLModule.forRoot<ApolloDriverConfig>({
            driver: ApolloDriver,
            graphiql: true,
            typePaths: ['./**/booksSchema.gql'],
        }),
        ClientsModule.register([{
            name: BOOKS_CATALOG_SERVICE,
            transport: Transport.GRPC,
            options: {
                package: 'books_grpc',
                protoPath: 'src/books/books.proto',
                url: process.env.BOOKS_CATALOG_SERVICE_URL ?? 'localhost:9090',
            },
        }])
    ],
    providers: [BooksResolver],
    controllers: [BooksController],
})
export class BooksModule { }
