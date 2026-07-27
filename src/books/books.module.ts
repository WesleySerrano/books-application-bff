import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import BooksResolver from './books.resolver';
import { BOOKS_CATALOG_SERVICE } from '../utils/const';

@Module({
    imports: [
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
})
export class BooksModule { }
