import styles from "./Drees.module.css";
import woman from "./../../assets/dresswoman.webp";
import man from "./../../assets/dressman.jpeg";

const Drees = () => {
  return (
    <div className={styles.containerDrees}>
      <span className={styles.dreesTitle}>Стиль</span>

      <div className={styles.containerUnderTittle}>
        <span className={styles.textTittle}>Дорогие гости</span>

        <div className={styles.text}>
          <p>
            Мы очень стараемся сделать праздник красивым и просим вас выбрать
            одежду в<br /> <strong>чёрных тонах</strong>.
          </p>

          <p>
            <strong>Мужчины:</strong> классические варианты — чёрный низ, белый
            или чёрный верх.
          </p>

          <p>
            <strong>Девушки:</strong> основной цвет — чёрный. Белые аксессуары
            придутся очень к месту!
          </p>
        </div>
      </div>

      <div className={styles.containerBottom}>
        <div className={styles.containerWoman}>
          <img src={woman} alt="Женский образ в чёрном" />
        </div>
        <div className={styles.containerBoys}>
          <img src={man} alt="Мужской образ в чёрном" />
        </div>
      </div>
    </div>
  );
};

export default Drees;
