// https://code.example.com/ref
fn main() {
    for _ in 0..1000 {
        let rt = tokio::runtime::Builder::new_current_thread()
            .enable_all()
            .build()
            .unwrap();

        drop(rt);
    }
}
