import { Metadata } from '@grpc/grpc-js';
import { Observable } from 'rxjs';

// 1. Map the request/response payloads
export interface BookSearch {
  id: string;
}

export interface BookGrpc {
  id: string;
  name: string;
  author: string;
}

export interface AddBookGrpc {
  name: string;
  author: string;
}

export interface ListBookGrpc {
  books: BookGrpc[];
}

// 2. Map the gRPC Service Interface
// NestJS uses RxJS Observables for gRPC streaming/async responses by default
export interface BookGrpcServiceClient {
  requestBookById(data: BookSearch): Observable<BookGrpc>;
  requestBooks(data: {}, metadata: Metadata): Observable<ListBookGrpc>; // google.protobuf.Empty is an empty object {}
  addBook(data: AddBookGrpc): Observable<BookGrpc>;
}