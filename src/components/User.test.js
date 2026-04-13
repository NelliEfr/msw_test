import { render, screen, waitFor } from "@testing-library/react"; // Добавили waitFor
import { User } from "./User";
import { server } from "../api/server";
import { http, HttpResponse } from "msw";
import "@testing-library/jest-dom";

describe("User", () => {
    test("показывает пользователя после загрузки", async () => {
        render(<User />);
      
        // 1. Проверяем начальное состояние
        expect(screen.getByText(/loading/i)).toBeInTheDocument();
      
        // 2. Ждем, пока исчезнет лоадер И появится имя.
        // waitFor объединяет проверки в один акт, что убирает ошибки act()
        await waitFor(() => {
          expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
          expect(screen.getByText("Alex")).toBeInTheDocument();
        });
    });
      
    test("показывает ошибку при 500", async () => {
        server.use(
          http.get("/api/user", () => {
            return new HttpResponse(null, { status: 500 });
          })
        );
      
        render(<User />);
      
        // Здесь тоже используем waitFor, так как setLoading(false) вызывается после setError(true)
        await waitFor(() => {
          expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
          expect(screen.getByText("Error")).toBeInTheDocument();
        });
    });

    test("показывает загрузку во время запроса", async () => {
        render(<User />);
        
        // Проверяем, что загрузка есть
        expect(screen.getByText(/loading/i)).toBeInTheDocument();
      
        // Дожидаемся любого изменения, которое происходит после fetch, 
        // чтобы стейт успел обновиться до закрытия теста.
        await screen.findByText(/Alex|Error/); 
    });
});
