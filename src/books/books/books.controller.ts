import { Controller, Inject } from '@nestjs/common';
import * as microservices from '@nestjs/microservices';
import { Book } from '../books.schema';
import { BookGrpcServiceClient } from '../books.interface';

@Controller('books')
export class BooksController {


    // Automatically executed when the module starts up
    onModuleInit() {
        // This dynamically maps the proto definitions to our BookGrpcServiceClient interface
    }
}
